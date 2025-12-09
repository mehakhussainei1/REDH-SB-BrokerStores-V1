/**
* @NApiVersion 2.x
* @NModuleScope Public
*/
define([
    './BrokerStore.ei1.Model'
], function (
    BrokerStoreei1Model
) {
    'use strict';

    function service (context) {
        var response = {};

        switch (context.request.method) {
            case 'GET':
                response =  BrokerStoreei1Model.get(context.request)
                break;
        }

        context.response.write(JSON.stringify(response));
    }

    return {
        service: service
    }
})