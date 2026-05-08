import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: 'e2815f367fab483b934ad8b2fe080b7f'
                    }
                    br0: {
                        table: 'sys_script'
                        id: '163fe8a4b0974279aac521cd4ed85c6e'
                    }
                    cs0: {
                        table: 'sys_script_client'
                        id: 'd5a284bbe438429aa09a83ccade9bf5d'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '3d4e2f01d01a4f04ae49b123bd65e039'
                    }
                    src_server_script_js: {
                        table: 'sys_module'
                        id: 'a1f390df68514b5fbade25682b5c1e32'
                    }
                }
            }
        }
    }
}
