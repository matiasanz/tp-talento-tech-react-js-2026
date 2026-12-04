export class MovieEntry {
    constructor({id, title, durationMinutes, poster, releaseDate}={}){
        this.id = id
        this.title = title
        this.poster = poster
        this.durationMinutes = durationMinutes
        this.releaseDate = releaseDate
    }
}

export class Movie extends MovieEntry{
    constructor({id, title, durationMinutes, poster, releaseDate, searchValue, cast, summary, director}={}){
        super({id, title, durationMinutes, poster, releaseDate})
        this.searchValue = searchValue
        this.cast = cast
        this.summary = summary
        this.director = director
    }
}

export class Person {
    constructor({name, lastName} = {}){
        this.name = name
        this.lastName = lastName
    }
}


export class PersonDraft extends Person {
    constructor({ id, name = '', lastName = '', includeInSearch = true } = {}) {
        super({ name, lastName })
        this.id = id
        this.includeInSearch = includeInSearch
    }
}

export class MovieDraft {
    constructor(cast) {
        this.title = ''
        this.poster = ''
        this.summary = ''
        this.durationMinutes = '00:00'
        this.releaseDate = ''
        this.cast = cast
    }
}