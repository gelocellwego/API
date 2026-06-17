exports.up = async function (knex) {
    await knex.schema.createTable(
        'dbo_tblsystemusercredentials',
        (table) => {
            table.bigIncrements(
                'SystemUserCredentialId'
            );

            table.bigInteger(
                'SystemUserId'
            );

            table.longtext(
                'SystemUserUsername'
            );

            table.longtext(
                'SystemUserPassword'
            );

            table.boolean(
                'SystemUserCredentialIsSecured'
            ).defaultTo(false);

            table.datetime(
                'SystemUserCredentialCreatedAt',
                { precision: 6 }
            );

            table.datetime(
                'SystemUserCredentialLastUpdatedAt',
                { precision: 6 }
            );
        }
    );
};

exports.down = async function (knex) {
    await knex.schema.dropTableIfExists(
        'dbo_tblsystemusercredentials'
    );
};