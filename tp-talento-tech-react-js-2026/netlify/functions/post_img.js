import {imagesRepo, UnsupportedMediaTypeError} from "./src/repositories/images_repo";
import { method, responseError } from "./src/utils/server";


const POST = "POST"

export default method(POST, async (request) => {
    const { imageBase64 } = await request.json();

    const formData = new FormData();
    formData.append("image", imageBase64);

    try {
        const data = await imagesRepo.saveImage(formData)
    
        return { body: data, status: 200 }
    } catch(err){
        console.error(err)
        switch(err.type){
            case UnsupportedMediaTypeError:
                return responseError(422, "unsupported media type")
            default:
                return responseError(502, "bad gateway")
        }
    }
}) 
    