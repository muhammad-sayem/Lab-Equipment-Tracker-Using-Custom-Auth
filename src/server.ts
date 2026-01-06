import app from "./app";
import { prisma } from "./lib/prisma";
const PORT = process.env.PORT || 3000

async function server() {

  try {
    prisma.$disconnect();

    app.listen(PORT, () => {
      console.log(`The server is running on port ${PORT}`);
    })
  }

  catch (error) {
    console.log(error);
    await prisma.$disconnect();
    process.exit(1);
  }
}

server();