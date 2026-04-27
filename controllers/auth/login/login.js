// routes/auth.js
const bcrypt  = require('bcrypt');      // use bcrypt, not bcryptjs
const {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
  revokeRefreshToken
} = require('../../../services/authService');


// POST /:tenantSlug/auth/login
const login = async(req , res)=> {
  try {
    const { email, password } = req.body;
    // req.models.Admin comes from tenantMiddleware
    const admin = await req.models.Admin.findOne({ email });
    if (!admin) return res.status(401).json({ error: 'Invalid credentials' });

    console.log("admin = " , admin)
    
    const ok = await bcrypt.compare(password, admin.password);
    console.log("ok = " , ok)
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

    // issue tokens
    const accessToken  = generateAccessToken({ sub: admin._id, tenantSlug: req.tenant.tenantSlug });
    const refreshToken = await generateRefreshToken(admin._id);

    // send refresh token as httpOnly cookie
    res.cookie('jid', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      path: '/'+req.tenant.tenantSlug+'/auth/refresh'
    });

    res.status(200).json({ message : 'Successfully Logged In' ,  accessToken , refreshToken , tenantSlug: req.tenant.tenantSlug });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
    // next(err);
  }
}

// POST /:tenantSlug/auth/refresh
const refreshToken = async(req , res)=>{
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) return res.status(401).json({ error: 'No refresh token' });

    const doc = await verifyRefreshToken(refreshToken);
    console.log("doc = " , doc)
    // rotate tokens
    await revokeRefreshToken(doc.tokenId);

    const newRefreshToken = await generateRefreshToken(doc.adminId);
    console.log("newRefreshToken = " , newRefreshToken)
    res.cookie('jid', newRefreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      path: '/'+ req.tenant.tenantSlug +'/auth/refresh'
    });

    const accessToken = generateAccessToken({ sub: doc.adminId, tenantSlug: req.tenant.tenantSlug });
    res.json({ accessToken , refreshToken : newRefreshToken, tenantSlug: req.tenant.tenantSlug  });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
    // next(err);
  }
}

// POST /:tenantSlug/auth/logout
const logout = async(req , res)=> {
  try {
    const { refreshToken } = req.body;
    if (refreshToken) {
      try {
        const { tokenId } = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
        await revokeRefreshToken(tokenId);
      } catch {}
    }
    res.clearCookie('jid', { path: '/'+req.tenant.tenantSlug+'/auth/refresh' });
    res.sendStatus(204);
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
    // next(err);
  }
}

const fetchMe = async(req , res)=>{
    try {
      // 1) req.user is from authMiddleware, req.tenant & req.models from tenantMiddleware
      const { id: adminId } = req.user;
      const { Admin }       = req.models;
  
      // 2) Fetch the admin
      const admin = await Admin.findById(adminId, 'companyName email role countryCode phoneNumber address isActive ').lean();
      if (!admin) return res.status(404).json({ error: 'User not found' });
  
      // 3) Return both admin + tenant info
      return res.json({
        admin: {
          adminId:    admin._id,
          hospitalName:  admin.companyName,
          email: admin.email,
          role:  admin.role,
          countryCode:  admin.countryCode,
          phoneNumber:  admin.phoneNumber,
          address:  admin.address,
          isActive:  admin.isActive,
        },
        tenant: {
          tenantId:   req.tenant.tenantId,
          name: req.tenant.tenantName,
          slug: req.tenant.tenantSlug,
          plan: req.tenant.plan
        }
      });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
}


module.exports = {
    login,
    refreshToken,
    logout,
    fetchMe
}
