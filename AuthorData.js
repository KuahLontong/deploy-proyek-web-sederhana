export default class AuthorData {
  constructor() {
    this.data = [];
    this.currentIndex = 0;

    this.authorName = document.getElementById('authorName');
    this.authorImage = document.getElementById('authorImage');
    this.prevBtn = document.getElementById('prevBtn');
    this.nextBtn = document.getElementById('nextBtn');

    // Pastikan tombol tidak error saat data belum tersedia
    this.prevBtn.addEventListener('click', () => this.showPrevious());
    this.nextBtn.addEventListener('click', () => this.showNext());
  }

  async getAuthorData() {
    try {
      const response = await fetch('https://picsum.photos/v2/list?page=1&limit=100');
      this.data = await response.json();
      return this.data;
    } catch (error) {
      console.error('Gagal ambil data:', error);
      throw error;
    }
  }

  displayAuthor() {
    if (!this.data || this.data.length === 0) {
      this.authorName.textContent = 'Tidak ada data author';
      this.authorImage.src = '';
      return;
    }

    const currentAuthor = this.data[this.currentIndex];
    this.authorName.textContent = currentAuthor.author;
    this.authorImage.src = currentAuthor.download_url;
  }

  showNext() {
    if (this.data.length === 0) return;
    this.currentIndex = (this.currentIndex + 1) % this.data.length;
    this.displayAuthor();
  }

  showPrevious() {
    if (this.data.length === 0) return;
    this.currentIndex = (this.currentIndex - 1 + this.data.length) % this.data.length;
    this.displayAuthor();
  }
}
