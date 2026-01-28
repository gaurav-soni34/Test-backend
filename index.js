require('dotenv').config()
const express= require('express')

const app= express()
const port =4000

const githubData=
{
  "login": "gaurav-soni34",
  "id": 173434355,
  "node_id": "U_kgDOClZl8w",
  "avatar_url": "https://avatars.githubusercontent.com/u/173434355?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/gaurav-soni34",
  "html_url": "https://github.com/gaurav-soni34",
  "followers_url": "https://api.github.com/users/gaurav-soni34/followers",
  "following_url": "https://api.github.com/users/gaurav-soni34/following{/other_user}",
  "gists_url": "https://api.github.com/users/gaurav-soni34/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/gaurav-soni34/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/gaurav-soni34/subscriptions",
  "organizations_url": "https://api.github.com/users/gaurav-soni34/orgs",
  "repos_url": "https://api.github.com/users/gaurav-soni34/repos",
  "events_url": "https://api.github.com/users/gaurav-soni34/events{/privacy}",
  "received_events_url": "https://api.github.com/users/gaurav-soni34/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": null,
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 16,
  "public_gists": 0,
  "followers": 1,
  "following": 0,
  "created_at": "2024-06-21T04:49:18Z",
  "updated_at": "2026-01-28T20:49:56Z"
}
app.get('/',(req,res)=>{
    res.send('Hello world')
})
app.get('/twiter',(req,res)=>{
    res.send('gauravsoni')
})
app.get('/login',(req,res)=>{
    res.send('<h1>Please login to chai or code</h1>')
})
app.get('/github',(req,res)=>{
    res.json(githubData)
})
app.listen(process.env.PORT,()=>{
    console.log(`Example app listening on ${port}`)
})