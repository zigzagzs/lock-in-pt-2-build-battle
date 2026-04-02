document.getElementById('generateBtn').addEventListener('click', function() {
    const text = document.getElementById('memeText').value.toLowerCase();
    const keywordImages = {
        "professor": "https://www.bu.edu/files/2024/12/Screenshot-2024-12-13-at-12.42.40%E2%80%AFPM.png",
        "calling": "https://tricolortimes.com/wp-content/uploads/2025/04/Cynthia-M-TikTok-Brainrot-731x1200.jpg",
        "ice": "https://i1.sndcdn.com/artworks-BnjgTv8TZ7zwPxf0-VhSzWw-t500x500.jpg", // Your image
        "success": "https://i.kym-cdn.com/photos/images/original/000/531/557/56f.jpg",
        "distracted": "https://i.kym-cdn.com/photos/images/newsfeed/001/399/219/eb6.jpg",
        "this is fine": "https://i.kym-cdn.com/photos/images/newsfeed/001/240/323/eb6.png",
        // Add more keywords and image URLs as needed
    };
    const defaultImage = "https://i.pinimg.com/736x/e6/c7/31/e6c731ea0deeedcbaa24545651d420ac.jpg"; // Default placeholder image

    let imageUrl = defaultImage;
    for (let keyword in keywordImages) {
        if (text.includes(keyword)) {
            imageUrl = keywordImages[keyword];
            break;
        }
    }

    document.getElementById('memeImage').src = imageUrl;
    document.getElementById('memeTextOverlay').textContent = document.getElementById('memeText').value;
});
