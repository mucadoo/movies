module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('movies', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
        type: Sequelize.STRING,
      },
      year: {
        type: Sequelize.INTEGER,
      },
      running_time: {
        type: Sequelize.INTEGER,
      },
      poster_link: {
        type: Sequelize.STRING,
      },
      release_date: {
        type: Sequelize.DATE,
      },
      summary_text: {
        type: Sequelize.TEXT,
      },
      storyline: {
        type: Sequelize.TEXT,
      },
      country: {
        type: Sequelize.STRING,
      },
      language: {
        type: Sequelize.STRING,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
    });
  },
  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('movies');
  }
};
