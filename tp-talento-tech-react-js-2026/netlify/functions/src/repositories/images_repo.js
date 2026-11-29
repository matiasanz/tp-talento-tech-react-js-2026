import { ImgBBClient, UnsupportedMediaTypeError } from "../../../../src/js/repositories/imgbb/client";

const apiClient = new ImgBBClient(process.env.IMGBB_API_KEY, process.env.IMGBB_API_EXPIRATION, process.env.IMGBB_URL)

export {UnsupportedMediaTypeError}

class Repository {
    constructor(client){
        this.client = client
    }

    async saveImage(imgFile){
        return this.client.uploadFile(imgFile)
    }
}

export default new Repository(apiClient)