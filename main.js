const BASE_URL = 'https://post-backend-wkxt.onrender.com/';
//elements

const postDiv = document.getElementById('posts');
window.onload = getAllPosts();
async function getAllPosts() {
    
        const response = await fetch(`${BASE_URL}/posts`);
        const data = await response.json();

        console.log(data);

        postDiv.innerHTML = data.posts.map(post => `
            
                <div class="post">

                <h3>${post.title}</h3>
                <p>${post.message}</p>
                </div>
        `).join('');
        
    }
