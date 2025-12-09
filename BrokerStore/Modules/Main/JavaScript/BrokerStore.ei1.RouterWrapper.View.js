define('BrokerStore.ei1.RouterWrapper.View', [
    'PageType.Base.View',
    'BrokerStore.ei1.LandingPage.Main.View',
    'BrokerStore.ei1.StandardPage.View',
    'BrokerStore.ei1.Model',
    'Backbone',
    'jQuery'
], function (
    PageTypeBaseView,
    LandingPageView,
    StandardPageView,
    BrokerStoreei1Model,
    Backbone,
    jQuery
) {
    'use strict';

    return Backbone.View.extend({

        initialize: function (options) {
            this.options = options;
            this.brokerId = String(options.routerArguments && options.routerArguments[0]);
            this.model = new BrokerStoreei1Model();
        },

        
        beforeShowContent: function () {
            var self = this;

            return this.model.fetch({
                data: { internalid: this.brokerId }
            })
            .then(function (response) {
             console.log("Before If" ,response)
                if (!response || !response.success) {
                    console.log("After If" ,response)
                    Backbone.history.navigate('page-not-found', { trigger: true });
                    return jQuery.Deferred().reject();
                }

                // ✔️ VALID VENDOR → store details in session
                sessionStorage.setItem('broker_vendor_name', response.vendorname);
                sessionStorage.setItem('broker_vendor_id', response.internalid);

                // 🔥 DECIDE VIEW AFTER VALIDATION
                if (self.brokerId === "64116") {
                    self.activeView = new LandingPageView(self.options);
                } else {
                    self.activeView = new StandardPageView(self.options);
                }

                // Continue with child view initialization
                return self.activeView.beforeShowContent
                    ? self.activeView.beforeShowContent()
                    : jQuery.Deferred().resolve();
            })
            .fail(function () {
                Backbone.history.navigate('page-not-found', { trigger: true });
            });
        },

        render: function () {
            if (this.activeView) {
                this.activeView.render();
                this.$el.html(this.activeView.$el);
            }
        },

        getContext: function () {
            return {};
        }
    });
});
