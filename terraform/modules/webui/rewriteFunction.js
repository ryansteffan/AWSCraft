/**
 * Appends index.html to the end of the URI when no other file
 * extensions are present.
 * @param {*} event Event from cloudfront
 * @returns Modified request with the index.html appended.
 */
function handler(event) {
	var request = event.request;
	var uri = request.uri;

	if (uri.endsWith("/")) {
		request.uri = uri + "index.html";
		return request;
	}

	if (!uri.includes(".")) {
		request.uri = uri + "/index.html";
	}

	return request;
}
