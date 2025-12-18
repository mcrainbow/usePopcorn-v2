interface MovieDetails {
  status: null | unknown
  externalId: {
    imdb: string
    tmdb: number
    kpHD: string
  }
  rating: {
    kp: number
    imdb: number
    filmCritics: number
    russianFilmCritics: number
    await: null | unknown
  }
  votes: {
    kp: number
    imdb: number
    filmCritics: number
    russianFilmCritics: number
    await: number
  }
  backdrop: {
    url: string
    previewUrl: string
  }
  movieLength: number
  images: {
    framesCount: number
  }
  productionCompanies: {
    name: string
    url: string
    previewUrl: string
  }[]

  spokenLanguages: [
    {
      name: string
      nameEn: string
    }[]
  ]
  id: number
  type: string
  name: string
  description: string
  distributors: {
    distributor: string
    distributorRelease: string
  }
  premiere: {
    world: string
    russia: string
    bluray: string
    dvd: string
    cinema: null | unknown
    digital: null | unknown
  }
  slogan: string
  year: number
  budget: {
    value: number
    currency: string
  }
  poster: {
    url: string
    previewUrl: string
  }
  facts: {
    value: string
    type: string
    spoiler: boolean
  }[]

  genres: {
    name: string
  }[]
  countries: {
    name: string
  }[]
  seasonsInfo: [] | unknown
  persons: {
    id: number
    photo: string
    name: string
    enName: string
    description: string
    profession: string
    enProfession: string
  }[]

  lists: string[]
  typeNumber: 1
  alternativeName: string
  enName: string
  names: {
    name: string
    language?: string
    type?: string | null
  }[]

  ageRating: number
  ratingMpaa: string
  updatedAt: string
  fees: Record<
    string,
    {
      value: number
      currency: string
    }
  >
  shortDescription: string
  technology: {
    hasImax: boolean
    has3D: boolean
  }
  ticketsOnSale: boolean
  sequelsAndPrequels: unknown[]

  similarMovies: {
    id: number
    name: string
    alternativeName: string
    type: string
    poster: {
      url: string
      previewUrl: string
    }
    rating: {
      kp: number
      imdb: number
      filmCritics: number
      russianFilmCritics: number
      await: null | unknown
    }
    year?: number | null
  }[]
  imagesInfo: {
    framesCount: number
  }
  logo: {
    url: string
    previewUrl: string
  }
  top10: number | null
  top250: number | null
  audience: {
    count: number
    country: string
  }[]

  deletedAt: null | unknown
  isSeries: boolean
  seriesLength: null | unknown
  totalSeriesLength: null | unknown
  networks: null | unknown
  videos: unknown
  isTmdbChecked: boolean
  watchability: {
    items: unknown[]
  }
  userRatingsParsed: boolean
  keywordsParsed: boolean
  studioParsed: boolean
}
interface Movie {
  id: number
  name: string

  alternativeName: string

  enName: string

  type: string

  year: number

  description: string

  shortDescription: string

  movieLength: number

  isSeries: boolean

  ticketsOnSale: boolean

  totalSeriesLength: null | unknown

  seriesLength: null | unknown
  ratingMpaa: string

  ageRating: number

  top10: number | null

  top250: number | null

  typeNumber: number

  status: null | unknown
  names: { name: string }[]
  externalId: {
    imdb: string
    tmdb: number
    kpHD: string
  }
  logo: {
    url: string
    previewUrl: string
  }
  poster: {
    url: string
    previewUrl: string
  }
  backdrop: {
    url: string
    previewUrl: string
  }
  rating: {
    kp: number
    imdb: number
    filmCritics: number
    russianFilmCritics: number
    await: null | unknown
  }
  votes: {
    kp: number
    imdb: number
    filmCritics: number
    russianFilmCritics: number
    await: number
  }
  geners: { name: string }[]
  countries: { name: string }[]
}

export type { MovieDetails, Movie }
