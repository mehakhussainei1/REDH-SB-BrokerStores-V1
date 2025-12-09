define('BrokerStore.ei1.LandingPage.Main', [
    'BrokerStore.ei1.LandingPage.Main.View',
    'BrokerStore.ei1.StandardPage.View',
    'BrokerStore.ei1.RouterWrapper.View'

], function (
    BrokerStoreLandingPageView,
    BrokerStoreStandardPageView,
    BrokerStoreRouterWrapperView

) {
    'use strict';

    return {
        mountToApp: function (container) {
            var layout = container.getComponent('Layout');
            var cart = container.getComponent('Cart');
            var environment = container.getComponent('Environment');
            var baseUrl = environment.getSiteSetting().touchpoints.home;

            // var baseUrl = "https://enroll.rdhnav.com/sca-dev-2024-2-0/shopping-local.ssp#";
            $('#custom-header').css('display', 'none');
            $('#reef-footer').css('display', 'none');


            // Backbone.history.on('route', function (router, route, params) {
            //     layout.on('afterShowContent', function () {
            //         if (window.location.href == baseUrl) {
            //             $('#individual-member-footer').css('display', 'block');
            //             $('#reef-footer').css('display', 'none');
            //             $('#native-header').css('display', 'block');
            //             $('#custom-header').css('display', 'none');
            //             $('#redh-contact').css('display', 'inline-block');
            //             $('#reef-contact').css('display', 'none');
            //             headerStyling("one", "member", 'blue')
            //         }
            //         var currentTouchpoint = environment.getConfig('currentTouchpoint');
            //         var currentFragment = Backbone.history.fragment;
            //         if (sessionStorage.getItem('broker')) {
            //             $('html').attr('data-theme', 'reefBroker');

            //             if (window.location.href.includes('reefhealth')) {
            //                 $('#native-header').css('display', 'none');
            //                 $('#custom-header').css('display', 'block');
            //                 $('#reef-footer').css('display', 'block');
            //                 $('#individual-member-footer').css('display', 'none');
            //             } 
            //             else if (window.location.href != baseUrl) {
            //                 $('.login-register-cancel-anchor').attr('href', '/reefhealth')
            //                 $('#site-footer').css('background', '#ee2966');
            //                 $('#redh-contact').css('display', 'none');
            //                 $('#reef-contact').css('display', 'inline-block');
            //                 $('#redh-logo').css('display', 'none');
            //                 $('#reef-logo').css('display', 'block');
            //                 // $('#agent-field-box').css('display','block')

            //                 getHeaderTabDetail(currentTouchpoint, currentFragment, "pink")
            //             }

            //         } else {
            //             $('html').removeAttr('data-theme');
            //             getHeaderTabDetail(currentTouchpoint, currentFragment, "blue");
            //         }
            //     })
            // });

            Backbone.history.on('route', function (router, route, params) {
                layout.on('afterShowContent', function () {
                    if (window.location.href == baseUrl) {
                        $('#individual-member-footer').css('display', 'block');
                        $('#reef-footer').css('display', 'none');
                        $('#native-header').css('display', 'block');
                        $('#custom-header').css('display', 'none');
                        $('#redh-contact').css('display', 'inline-block');
                        $('#reef-contact').css('display', 'none');
                        headerStyling("one", "member", 'blue')
                    }
                    var currentUrl = window.location.href;
                    var brokerIdMatch = currentUrl.match(/broker\/(\d+)/);
                    console.log(brokerIdMatch)
                    var brokerId = brokerIdMatch ? brokerIdMatch[1] : null;
                    console.log(brokerId)

                    var currentTouchpoint = environment.getConfig('currentTouchpoint');
                    var currentFragment = Backbone.history.fragment;

                    if (sessionStorage.getItem('broker_id')) {
                        $('html').attr('data-theme', 'reefBroker');
                        if (brokerId === "64116") {
                            // Reef Health logic
                            $('#native-header').css('display', 'none');
                            $('#custom-header').css('display', 'block');
                            $('#reef-footer').css('display', 'block');
                            $('#individual-member-footer').css('display', 'none');
                        }
                        else if (window.location.href != baseUrl) {
                            $('.login-register-cancel-anchor').attr('href', '/broker/' + brokerId)
                            $('#site-footer').css('background', '#ee2966');
                            $('#redh-contact').css('display', 'none');
                            $('#reef-contact').css('display', 'inline-block');
                            $('#redh-logo').css('display', 'none');
                            $('#reef-logo').css('display', 'block');
                            // $('#agent-field-box').css('display','block')

                            getHeaderTabDetail(currentTouchpoint, currentFragment, "pink")
                        }
                    } else {
                        $('html').removeAttr('data-theme');
                        getHeaderTabDetail(currentTouchpoint, currentFragment, "blue");
                    }
                })
            });

            var PageType = container.getComponent('PageType');

            jQuery(document).on('click', '#order-wizard-step-button-continue', function () {
                var vendorId = sessionStorage.getItem('broker_vendor_id');
                console.log(vendorId)
                

                if (!vendorId) {
                    console.warn("No vendor internal ID found in sessionStorage.");
                    return;
                }

                var brokerData = {
                    fieldId: "custbody_broker",
                    type: "string",    
                    value: vendorId    
                };
                console.log("broker Data",brokerData)
                cart.setTransactionBodyField(brokerData)
                    .then(function () {
                        // console.log("Broker name set successfully:", vendorName);
                    })
                    .fail(function (error) {
                        console.error("setTransactionBodyField failed:", error);
                    });
            });

            // PageType.registerPageType({
            //     name: 'Reef Broker Store',
            //     routes: ['reefhealth'],
            //     view: BrokerStoreLandingPageView,
            //     defaultTemplate: {
            //         name: 'brokerstore_reefhealth_main.tpl',
            //         displayName: 'reef health'
            //     }
            // });

            PageType.registerPageType({
                name: 'Broker Store Standard Page',
                routes: ['broker/:id'],
                view: BrokerStoreRouterWrapperView,
                options: { layout: container.getComponent("Layout") },
                defaultTemplate: { name: 'brokerstore_standard_page.tpl', displayName: 'broker store Standard page' }
            });

        }
    }

    function headerStyling(number, type, color) {
        // console.log("Inside Else header styling", number, type, color);
        $('#' + number + '-custom').addClass(color + '-circle-fill');
        $("#" + type + "-custom").addClass(color + '-bottom-border');
        $('#' + type + '-text-custom').addClass(color + '-color');
    }

    function getHeaderTabDetail(currentTouchpoint, currentFragment, color) {
        if (currentTouchpoint == 'home' || currentTouchpoint == 'login') {
            headerStyling("one", "member", color)
        } else if (currentTouchpoint == 'checkout' && currentFragment == 'review') {
            headerStyling('three', 'review', color)


            //Reverse the changes of payment page
            $('#two-custom').removeClass(color + '-circle-fill');
            $("#payment-custom").removeClass(color + '-bottom-border')
            $('#payment-text-custom').removeClass(color + '-color');
        } else if (currentTouchpoint == 'checkout' && currentFragment.includes('opc')) {

            headerStyling('two', 'payment', color)

            //Reverse the changes of review if coming back to payment from review
            $('#two-custom').removeClass('no-circle-fill');
            $("#payment-custom").removeClass('no-bottom-border')
            $('#payment-text-custom').removeClass('no-color');

            $('#three-custom').removeClass(color + '-circle-fill');
            $('#review-custom').removeClass(color + '-bottom-border');
            $('#review-text-custom').removeClass(color + '-color')

        }
    }

});
