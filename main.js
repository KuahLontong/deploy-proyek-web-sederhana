import AuthorData from './AuthorData.js';

const authorGallery = new AuthorData();

authorGallery.getAuthorData()
  .then(() => {
    // Panggil displayAuthor TANPA parameter
    authorGallery.displayAuthor();
  })
  .catch(err => {
    console.error('Terjadi kesalahan:', err);
  });
