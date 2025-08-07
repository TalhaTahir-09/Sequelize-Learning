const { Sequelize, DataTypes, Model, Op } = require("sequelize");
require("dotenv").config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    dialect: process.env.DB_DIALECT,
  }
);

const User = sequelize.define("User", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  firstName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  lastName: {
    type: DataTypes.STRING,
    allowNull: true,
  },
},
  {
    tableName: "Users",
  }

)
const Bar = sequelize.define("Bar", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  barName: {
    type: DataTypes.TEXT,
    allowNull: false,
  }
},
  {
    tableName: "bars",
  }
)


User.sync();
Bar.sync();
async function dbSave() {
  const bar = await Bar.create({ barName: "Nope" })
  const user = await User.create({ firstName: "Talha1", lastName: "Tahir" }, { fields: ["firstName"] })
  const users = await User.findAll({
    limit: 10,
    // where: {
    //   [Op.or]: [{ id: 2 }, { id: 3 }]
    // }
  })
  const usersArr = users.map(e => e.dataValues)
  console.log(usersArr);
  // const users = await User.findAll({attributes: ["id"]});
  // console.log(users.every(user => user instanceof User));
  // console.log("All Users: ", JSON.stringify(users, null, 2))

  // user.set({
  //   firstName: "Omen",
  //   lastName: "Spookie",
  // })
  // user.update({firstName: "Clove"})
  // user.save();


  // console.log(user.toJSON());
  // await user.save();
}
dbSave();
console.log("User was saved in database");

async function dropTable() {
  await User.drop();
  console.log("User table dropped!");
}
async function dropAllTables() {
  await sequelize.drop();
  console.log("All Tables Dropped!")
}

// dropAllTables();

// console.log(User === sequelize.models.User);
module.exports = sequelize;
