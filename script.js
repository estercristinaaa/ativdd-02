document.addEventListener('DOMContentLoaded', () => {
    const searchButton = document.getElementById('searchButton');
    const searchInput = document.getElementById('searchInput');
    const resultsContainer = document.getElementById('results');

    searchButton.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            performSearch();
        }
    });

    async function performSearch() {
        const query = searchInput.value.trim();
        if (query === '') {
            resultsContainer.innerHTML = '<p class="status-message">Por favor, digite o nome de um artista.</p>';
            return;
        }

        resultsContainer.innerHTML = '<p class="status-message">Carregando...</p>';

        const apiUrl = `https://www.theaudiodb.com/api/v1/json/2/search.php?s=${encodeURIComponent(query)}`;

        try {
            const response = await fetch(apiUrl);
            if (!response.ok) {
                throw new Error(`Erro na rede: ${response.status}`);
            }

            const data = await response.json();
            resultsContainer.innerHTML = '';

            if (data.artists === null) {
                resultsContainer.innerHTML = '<p class="status-message">Nenhum artista encontrado. Tente outra busca.</p>';
                return;
            }

            data.artists.forEach(artist => {
                const artistCard = document.createElement('div');
                artistCard.classList.add('artist-card');
                artistCard.innerHTML = `
                    <img src="${artist.strArtistThumb || 'https://via.placeholder.com/300x200?text=Sem+Imagem'}" alt="Foto de ${artist.strArtist}">
                    <div class="artist-info">
                        <h2>${artist.strArtist || 'Nome não disponível'}</h2>
                        <p><strong>País:</strong> ${artist.strCountry || 'Não disponível'}</p>
                        <p><strong>Gênero:</strong> ${artist.strGenre || 'Não disponível'}</p>
                    </div>
                `;
                resultsContainer.appendChild(artistCard);
            });

        } catch (error) {
            resultsContainer.innerHTML = `<p class="status-message" style="color:red;">Ocorreu um erro: ${error.message}.</p>`;
            console.error('Erro na requisição:', error);
        }
    }
});