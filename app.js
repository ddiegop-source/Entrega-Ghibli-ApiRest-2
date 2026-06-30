import ghibliClient from './ghibli.js'

const btnGetMoviesId = document.getElementById('getMoviesId')
const btnGetMoviesTitleYear = document.getElementById('getMoviesTitleYear')
const btnGetMoviesByYear = document.getElementById('getMoviesByYear')
const btnGetMoviesTitleDirector = document.getElementById('getMoviesTitleDirector')
const btnGetMoviesTitleDescription = document.getElementById('getMoviesTitleDescription')

btnGetMoviesId.addEventListener('click', async () => {
    const result = await ghibliClient.getFilmsId()
    console.table(result)
})


btnGetMoviesTitleYear.addEventListener('click', async () => {
    const result = await ghibliClient.getTitleAndYear()
    console.table(result)
})


btnGetMoviesByYear.addEventListener('click', async () => {
    const yearQuery = prompt('De qué año quieres las peliculas? ej: 1999')
    const result = await ghibliClient.byYear(yearQuery)
    console.table(result)
})


btnGetMoviesTitleDirector.addEventListener('click', async () => {
    const result = await ghibliClient.getTitlesAndDirectors()
    console.table(result)
})


btnGetMoviesTitleDescription.addEventListener('click', async () => {
    const result = await ghibliClient.getTitleAndDescription()
    console.table(result)
})

