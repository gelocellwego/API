exports.up = async function (knex) {
    await knex.schema.createTable('dbo_tblclients', (table) => {
        table.bigIncrements('ClientId');

        table.string('ClientName', 100)
            .notNullable();

        table.string('ClientAddress', 100)
            .notNullable();

        table.string('ClientCeoName', 100)
            .notNullable();

        table.bigInteger('ClientContactNumber')
            .notNullable();

        table.string('ClientEmailAddress', 100)
            .notNullable();

        table.boolean('ClientIsActive')
            .defaultTo(true);

        table.boolean('ClientIsDeleted')
            .defaultTo(false);

        table.datetime('ClientCreatedAt', {
            precision: 6
        });

        table.datetime('ClientDeletedAt', {
            precision: 6
        })
        .nullable();
    });
};

exports.down = async function (knex) {
    await knex.schema.dropTableIfExists(
        'dbo_tblclients'
    );
};