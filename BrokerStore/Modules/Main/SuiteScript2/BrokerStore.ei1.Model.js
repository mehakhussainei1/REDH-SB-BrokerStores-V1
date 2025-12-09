/**
 * @NApiVersion 2.x
 * @NModuleScope TargetAccount
 */
define(['N/search'], function (search) {
    'use strict';

    var BrokerStoreei1Model = {
        get: function (request) {
            try {
                var internalId = request.parameters.internalid;

                if (!internalId) {
                    return {
                        success: false,
                        message: 'Missing vendor internalid parameter'
                    };
                }

                // 🔍 Try to lookup vendor
                var vendorLookup = search.lookupFields({
                    type: 'vendor',
                    id: internalId,
                    columns: ['entityid']
                });

                // ❌ If vendor does NOT exist → lookupFields returns empty object
                if (!vendorLookup || !vendorLookup.entityid) {
                    return {
                        success: false,
                        message: 'Vendor not found'
                    };
                }

                // ✔ Vendor exists
                return {
                    success: true,
                    internalid: internalId,
                    vendorname: vendorLookup.entityid
                };

            } catch (e) {
                log.error('Error in BrokerStoreei1Model.get', e);
                return {
                    success: false,
                    message: e.message
                };
            }
        }
    };

    return BrokerStoreei1Model;
});
