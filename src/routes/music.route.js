const express = require('express');
const musicController = require('../controllers/music.controller');
const authMiddleawre = require('../middleware/auth.middleware');
const multer = require('multer');

const upload = multer({
    storage: multer.memoryStorage(),
})
const router = express.Router();

router.post('/upload', authMiddleawre.authArtist, upload.single('music'), musicController.createMusic);
router.post('/create-album', authMiddleawre.authArtist, musicController.createAlbum);
router.get('/all', authMiddleawre.authUser, musicController.getAllMusics);
router.get('/albums', authMiddleawre.authUser, musicController.getAllAlbums);
router.get('/albums/:id', authMiddleawre.authUser, musicController.getAlbumById);

module.exports = router;
