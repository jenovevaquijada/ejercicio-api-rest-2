class GhibliAPI {
    constructor(baseUrl = "https://ghibliapi.vercel.app/films") {
        this.baseUrl = baseUrl;
        this.cache = null; 
    }

    async getFilms() {
        if (this.cache) return this.cache;
        
        try {
            // Ahora este fetch sí encontrará los datos
            const res = await fetch(this.baseUrl);
            if (!res.ok) throw new Error("Error al obtener films");
            const data = await res.json();
            this.cache = data; 
            return data;
        } catch (error) {
            console.error("Error de red:", error.message);
            throw error;
        }
    }

    async listarTitulosYDirectores() {
        const films = await this.getFilms();
        console.table(films.map(f => ({ Título: f.title, Director: f.director })));
        return films.map(f => `${f.title} - Dir: ${f.director}`).join('\n');
    }

    async listarTitulosYAnio() {
        const films = await this.getFilms();
        return films.map(f => `[${f.release_date}] ${f.title}`).join('\n');
    }

    async filtrarPorAnio() {
        const anio = parseInt(prompt("Ingrese un año (YYYY):"), 10);
        if (isNaN(anio)) return "Año inválido ingresado.";

        const films = await this.getFilms();
        const filtradas = films.filter(f => parseInt(f.release_date, 10) === anio);
        
        if (filtradas.length === 0) return `No se encontraron películas del año ${anio}`;
        return filtradas.map(f => `Match: ${f.title} (${f.release_date})`).join('\n');
    }

    async listarTitulosYDescripcion() {
        const films = await this.getFilms();
        return films.map(f => `TITULO: ${f.title}\nDESC: ${f.description}\n${'-'.repeat(20)}`).join('\n\n');
    }

    async listarIds() {
        const films = await this.getFilms();
        return films.map(f => `ID: ${f.id} | Film: ${f.title}`).join('\n');
    }
}

const api = new GhibliAPI();
const display = document.getElementById("salida");

async function controlador(accion) {
    display.textContent = "Cargando datos...";
    try {
        let resultado = "";
        switch (accion) {
            case 'titulosDirectores': resultado = await api.listarTitulosYDirectores(); break;
            case 'titulosAnio':      resultado = await api.listarTitulosYAnio(); break;
            case 'filtrarAnio':      resultado = await api.filtrarPorAnio(); break;
            case 'titulosDesc':      resultado = await api.listarTitulosYDescripcion(); break;
            case 'ids':              resultado = await api.listarIds(); break;
        }
        display.textContent = resultado;
    } catch (e) {
        display.textContent = "Error: " + e.message;
        console.error(e);
    }
}