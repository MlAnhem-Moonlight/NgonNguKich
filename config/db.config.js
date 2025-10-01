module.exports = {
    //HOST: "192.168.1.161",
    HOST: "localhost",
    PORT: "5432",
    USER: 'postgres',
    PASSWORD: "123456",
    DB: "QLSV",
    dialect: "postgres",
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    },
    options: {
        encrypt: false,
        trustServerCertificate: true,
    }
};