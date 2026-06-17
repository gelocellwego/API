const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());


app.use(
    '/api/system-users',
    require('./routes/SystemUserRoutes')
);
app.use(
    '/api/system-user-credentials',
    require('./routes/SystemUserCredentialsRoutes')
);
app.use(
    '/api/roles',
    require('./routes/RoleRoutes')
);
app.use(
    '/api/client',
    require('./routes/ClientRoutes')
);
app.use(
    '/api/auth',
    require('./routes/auth')
);

app.listen(3000, () => {
    console.log('Server running');
});