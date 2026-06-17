exports.up = async function (knex) {
    await knex.schema.createTable('dbo_tblroles', (table) => {
        table.bigIncrements('RoleId');

        table.string('RoleName', 100)
            .notNullable();

        table.string('RoleDescription', 100)
            .notNullable();
    });
};

exports.down = async function (knex) {
    await knex.schema.dropTableIfExists(
        'dbo_tblroles'
    );
};