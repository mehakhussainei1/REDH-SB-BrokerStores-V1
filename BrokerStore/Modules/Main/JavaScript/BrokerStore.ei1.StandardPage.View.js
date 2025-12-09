define('BrokerStore.ei1.StandardPage.View', [
    'brokerstore_standard_page.tpl',
    'Backbone',
    'jQuery'
], function (
    brokerstore_standard_page_tpl,
    Backbone,
    jQuery
) {
    'use strict';

    return Backbone.View.extend({

        template: brokerstore_standard_page_tpl,

        initialize: function (options) {
            this.brokerId = options.routerArguments && options.routerArguments[0];

            // Values already stored by RouterWrapper
            this.vendorName = sessionStorage.getItem('broker_vendor_name') || '';
            this.validVendor = !!this.vendorName;
        },

        beforeShowContent: function () {
            // No async validation needed here anymore
            return jQuery.Deferred().resolve();
        },

        getContext: function () {
            return {
                brokerId: this.brokerId,
                vendorName: this.vendorName,
                validVendor: this.validVendor
            };
        }
    });
});
