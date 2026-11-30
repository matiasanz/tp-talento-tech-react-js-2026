export const responseError = (status, message) => new Response({message}, {status})

export const method = (method, handler) => async(request) => {
    if (request.method !== method) {
        return responseError(405, "Method not allowed")
    }

    try {
        const {status, body} = await handler(request)

        return new Response(JSON.stringify(body), {
            status: status,
            headers: { "Content-Type": "application/json" },
        })

    } catch (error) {
        return responseError(500, "Internal server error")
    }
}
