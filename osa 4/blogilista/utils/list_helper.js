const lodash = require('lodash')

const dummy = (blogs) => {
  return 1
}

const totalLikes = (blogs) =>  {
    const sum = blogs.reduce((acc, luku) => acc + luku.likes, 0)
    return sum
}

const favoriteBlog = (blogs) =>  {

    if (blogs.length === 0) {
        return null
}

    const mostLikes = blogs.reduce((acc, luku) => acc.likes > luku.likes ? acc : luku)
    return mostLikes
}

const mostBlogs = (blogs) =>  {

    if (blogs.length === 0) {
        return null
}

    const amounts = lodash.countBy(blogs, 'author')
    const [author, count] = lodash.maxBy(Object.entries(amounts), pair => pair[1])
    return { author: author, blogs: count }
}

const mostLikes = (blogs) =>  {

        if (blogs.length === 0) {
            return null
}

   const authors = lodash.groupBy(blogs, 'author')
   const likesByAuthor = lodash.mapValues(authors, likes => totalLikes(likes))
   const [author, likes] = lodash.maxBy(Object.entries(likesByAuthor), pair => pair[1])
   return { author: author, likes: likes }
}

module.exports = {
  dummy,
  totalLikes,
  favoriteBlog,
  mostBlogs,
  mostLikes
}