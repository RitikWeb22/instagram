social media app

features

<!-- User -->

Register
login

<!-- post -->

create post
fetch the post
fetch the detail post by id only the user who created the post

packages we use
express,jsonwebtoken,mongoose,cookie-parser,bcryptjs,dotenv

file stucture

src
controller
post controller
auth controller
route
post
auth
model
post
auth

config
database
app.js

server.js

user {
username
email
password
bio
profile image
}

post{
caption
image
userId
}

edge collection
