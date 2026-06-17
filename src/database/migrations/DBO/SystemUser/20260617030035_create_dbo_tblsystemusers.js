exports.up = async function (knex) {
    await knex.schema.createTable('dbo_tblsystemusers', (table) => {
        table.bigIncrements('SystemUserId');

        table.longtext('SystemUserFirstName');
        table.longtext('SystemUserMiddleName');
        table.longtext('SystemUserLastName');
        table.longtext('SystemUserExtName');
        table.longtext('SystemUserEmailAddress');

        table.bigInteger('SystemUserRoleId');

        table.bigInteger('SystemUserLoginAttempt')
            .defaultTo(0);

        table.boolean('SystemUserIsActive')
            .defaultTo(true);

        table.boolean('SystemUserIsDeleted')
            .defaultTo(false);

        table.datetime('SystemUserCreatedAt', {
            precision: 6
        });

        table.datetime('SystemUserLastLog', {
            precision: 6
        });
    });
};

exports.down = async function (knex) {
    await knex.schema.dropTableIfExists(
        'dbo_tblsystemusers'
    );
};