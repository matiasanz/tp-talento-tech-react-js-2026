import { ImgBBClient, UnsupportedMediaTypeError } from "../../../../src/js/repositories/imgbb/client";
import ImagesRepo from "../../../../src/js/repositories/imgbb/images_repo";

const apiClient = new ImgBBClient(process.env.IMGBB_API_KEY, process.env.IMGBB_API_EXPIRATION, process.env.IMGBB_URL)

export const imagesRepo = new ImagesRepo(apiClient)
export {UnsupportedMediaTypeError}