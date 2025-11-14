sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'com.kiran.test.travledata',
            componentId: 'agencyList',
            contextPath: '/agency'
        },
        CustomPageDefinitions
    );
});