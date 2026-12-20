// routes/url.js
import express from 'express';
import { shortenUrl, redirectUrl, userUrls, getAnalytics, deleteUrl } from '../controller/UrlController.js';
import authMiddleware from '../middleware/authMiddleware.js';


const router = express.Router();

router.post('/shorten',authMiddleware, shortenUrl);
router.post('/shortenNoAuth', shortenUrl);
router.get('/getUserUrls',authMiddleware, userUrls);
router.get('/analytics',authMiddleware, getAnalytics)
router.get('/:code', redirectUrl);
router.delete('/:id', authMiddleware, deleteUrl)




export default router;
