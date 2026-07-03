import Movie from "../models/movie.model.js";

export const getMovies = async (req, res) => {
  try {
    const movies = await Movie.findAll();
    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMovieById = async (req, res) => {
  try {
    const movie = await Movie.findByPk(req.params.id);

    if (!movie) {
      return res.status(404).json({
        message: "La película no existe.",
      });
    }

    res.json(movie);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createMovie = async (req, res) => {
  try {
    const { title, genre, duration, year, synopsis } = req.body;

    if (!title || !genre || duration === undefined || year === undefined) {
      return res.status(400).json({
        message: "Title, genre, duration y year son obligatorios.",
      });
    }

    if (!Number.isInteger(duration) || duration <= 0) {
      return res.status(400).json({
        message: "Duration debe ser un número entero mayor a cero.",
      });
    }

    const currentYear = new Date().getFullYear();

    if (!Number.isInteger(year) || year < 1888 || year > currentYear) {
      return res.status(400).json({
        message: "Year debe ser un número entero entre 1888 y el año actual.",
      });
    }

    if (synopsis !== undefined && typeof synopsis !== "string") {
      return res.status(400).json({
        message: "Synopsis debe ser un texto.",
      });
    }

    const existingMovie = await Movie.findOne({
      where: { title },
    });

    if (existingMovie) {
      return res.status(400).json({
        message: "Ya existe una película con ese título.",
      });
    }

    const movie = await Movie.create({
      title,
      genre,
      duration,
      year,
      synopsis,
    });

    res.status(201).json(movie);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateMovie = async (req, res) => {
  try {
    const movie = await Movie.findByPk(req.params.id);

    if (!movie) {
      return res.status(404).json({
        message: "La película no existe.",
      });
    }
    // desestructuramos el body con las partes que necesitamos
    const { title, genre, duration, year, synopsis } = req.body;

    if (!title || !genre || duration === undefined || year === undefined) {
      return res.status(400).json({
        message: "Title, genre, duration y year son obligatorios.",
      });
    }

    if (!Number.isInteger(duration) || duration <= 0) {
      return res.status(400).json({
        message: "Duration debe ser un número entero mayor a cero.",
      });
    }

    const currentYear = new Date().getFullYear();

    if (!Number.isInteger(year) || year < 1888 || year > currentYear) {
      return res.status(400).json({
        message: "Year debe ser un número entero entre 1888 y el año actual.",
      });
    }

    if (synopsis !== undefined && typeof synopsis !== "string") {
      return res.status(400).json({
        message: "Synopsis debe ser un texto.",
      });
    }

    const existingMovie = await Movie.findOne({
      where: { title },
    });

    if (existingMovie && existingMovie.id !== movie.id) {
      return res.status(400).json({
        message: "Ya existe una película con ese título.",
      });
    }

    await movie.update({
      title,
      genre,
      duration,
      year,
      synopsis,
    });

    res.json(movie);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteMovie = async (req, res) => {
  try {
    const movie = await Movie.findByPk(req.params.id);

    if (!movie) {
      return res.status(404).json({
        message: "La película no existe.",
      });
    }

    await movie.destroy();

    res.json({
      message: "Película eliminada correctamente.",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
