const API_URL = 'https://api.thecatapi.com/v1/images/search?limit=6';

export const CatService = {
  async getCats() {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error('Error during the code is running');
    return await res.json();
  }
};