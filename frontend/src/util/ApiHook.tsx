type FetchType = "GET" | "PUT" | "POST"

export default function fetchJSON(type: FetchType, url: string, requestBody: any = null) {
  return fetch(url, {
    method: type,
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    },
    body: (requestBody) ? JSON.stringify(requestBody) : null
  })
}