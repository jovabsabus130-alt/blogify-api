async function getPostById(req, res) {
    const postId = req.params.postId;
    res.json({ "message": "Fetching data for post with ID: " + postId });
}
module.exports = {
    getPostById
};