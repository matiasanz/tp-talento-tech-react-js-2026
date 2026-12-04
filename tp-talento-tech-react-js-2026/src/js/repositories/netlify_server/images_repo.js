class Repository {
    async saveImage(imgFile) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(imgFile);
            
            reader.onerror = () => reject(new Error("Failed to read file"));
            
            reader.onload = async () => {
                try {
                    const base64String = reader.result.split(",")[1];

                    const res = await fetch("/.netlify/functions/post_img", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ imageBase64: base64String }),
                    });

                    const resText = await res.text();
                    
                    if (res.status === 413) {
                        return reject(new ErrPayloadTooLarge("La imagen supera el límite permitido por el servidor."));
                    }

                    if (res.status === 502 || res.status === 504 || resText.includes("Timeout")) {
                        return reject(new TimeoutError("La función de Netlify tardó demasiado en responder."));
                    }

                    let result;
                    try {
                        result = JSON.parse(resText);
                    } catch {
                        if (!res.ok) {
                            return reject(new Error(resText || `Error HTTP ${res.status}`));
                        }
                        result = resText;
                    }

                    if (!res.ok) {
                        const errorMessage = result?.message || result?.error || JSON.stringify(result);
                        return reject(new Error(errorMessage));
                    }

                    resolve(result);

                } catch (networkOrUnexpectedErr) {
                    reject(networkOrUnexpectedErr);
                }
            };
        });
    }
}

export default new Repository();

export class TimeoutError extends Error {
    constructor(message = "Request Timeout") {
        super(message);
        this.name = "TimeoutError";
        this.status = 408;
    }
}

export class ErrPayloadTooLarge extends Error {
    constructor(message = "Payload Too Large") {
        super(message);
        this.name = "ErrPayloadTooLarge";
        this.status = 413;
    }
}
