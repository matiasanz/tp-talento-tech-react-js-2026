import { BasicWriteRepo } from "./utils/basic_write_repo";
import { normalizeValueForSearch } from "../utils/search";
import { Person } from "../../domain/movie";

const mapMovie = m => {
    const castSearchIndex = []
    const cast = []
    for(const actor of m.cast){
        cast.push({...new Person(actor)})
        if(actor.includeInSearch){
            castSearchIndex.push(`${actor.name} ${actor.lastName}`)
        }
    }

    return {
        ...m,
        cast,
        searchValue: buildSearchValue([m.title, ...castSearchIndex]), 
        durationMinutes: parseDuration(m.durationMinutes)
    }
}

// utils

function buildSearchValue(fields){
    return fields.map(normalizeValueForSearch).join("|")
}

function parseDuration(durationHHMM){
    var timeParts = durationHHMM.split(":");
    return Number(timeParts[0]) * 60 + Number(timeParts[1]);
}

export default new BasicWriteRepo("movies", {mapper: mapMovie})
