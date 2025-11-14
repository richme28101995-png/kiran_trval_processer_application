sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/kiran/test/travledata/test/integration/pages/agencyList",
	"com/kiran/test/travledata/test/integration/pages/agencyObjectPage"
], function (JourneyRunner, agencyList, agencyObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/kiran/test/travledata') + '/test/flp.html#app-preview',
        pages: {
			onTheagencyList: agencyList,
			onTheagencyObjectPage: agencyObjectPage
        },
        async: true
    });

    return runner;
});

