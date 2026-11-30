class Repository {
    async saveImage(imgFile){
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(imgFile);
            reader.onerror = err => reject(new Error("failed to read file: "+err.message));
            reader.onload = async () => {
                const base64String = reader.result.split(",")[1];
    
                const res = await fetch("/.netlify/functions/post_img", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ imageBase64: base64String }),
                });
    
                res.json()
                    .then(result => {
                        if(!res.ok){
                            reject(result)
                            return
                        }
                        
                        resolve(result)
                    })
                    .catch(reject)
            };
        })
    };

}

export default new Repository()