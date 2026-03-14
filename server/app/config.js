const config = {
  port: process.env.PORT || 3001,
  databaseUrl: process.env.MONGODB_URI || "mongodb+srv://admin:admin@myapp.i7lb69n.mongodb.net/angular_project?retryWrites=true&w=majority&appName=myApp",
  JwtSecret: process.env.JWT_SECRET || 'secret'
};

export default config;
