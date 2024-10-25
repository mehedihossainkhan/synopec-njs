const { PrismaClient } = require('@prisma/client');

let DB;

if (!global.prisma) {
  DB = new PrismaClient();
  if (process.env.NODE_ENV !== 'production') global.prisma = DB;
} else {
  DB = global.prisma;
}

module.exports = DB;