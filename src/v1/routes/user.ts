
const userRouter = express.router()

userRouter.get('/users/', (req, res)=>{
    res.send('get users')
})

userRouter.post('/users/', (req, res)=>{
    res.send('User saved')
})

userRouter.put('/users/', (req, res)=>{
    res.send('User put')
})

userRouter.delete('/users/', (req, res)=>{
    res.send('User deleted')
})

module.exports(userRouter)