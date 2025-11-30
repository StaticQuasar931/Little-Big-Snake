ZendeskController = window.ZendeskController = {
    open: function (accountId, customFields) {
        function getBrowserName () {
            var aKeys = ["MSIE", "Firefox", "Safari", "Chrome", "Opera"],
                sUsrAg = navigator.userAgent, nIdx = aKeys.length - 1;
            for (nIdx; nIdx > -1 && sUsrAg.indexOf(aKeys[nIdx]) === -1; nIdx--);
            return aKeys [nIdx];
        }
        function getOs(){
            var OSName = "Unknown";
            if (window.navigator.userAgent.indexOf("Windows NT 10.0")!= -1) OSName="Windows 10";
            if (window.navigator.userAgent.indexOf("Windows NT 6.2") != -1) OSName="Windows 8";
            if (window.navigator.userAgent.indexOf("Windows NT 6.1") != -1) OSName="Windows 7";
            if (window.navigator.userAgent.indexOf("Windows NT 6.0") != -1) OSName="Windows Vista";
            if (window.navigator.userAgent.indexOf("Windows NT 5.1") != -1) OSName="Windows XP";
            if (window.navigator.userAgent.indexOf("Windows NT 5.0") != -1) OSName="Windows 2000";
            if (window.navigator.userAgent.indexOf("Mac")            != -1) OSName="Mac/iOS";
            if (window.navigator.userAgent.indexOf("X11")            != -1) OSName="UNIX";
            if (window.navigator.userAgent.indexOf("Linux")          != -1) OSName="Linux";
            return OSName;
        }
        
        if(!customFields){
            customFields = {
                1500000353721:getOs(),  //Operating system 
                1500000358162:getBrowserName(),  //Device Model ( browser )
                1500000357502:window.Data?window.Data.get("unique_user_id"):""
            };
        }
        
        console.log(accountId, customFields);
        zE('webWidget', 'open');
        zE('webWidget', 'show');

        var fields = [];
        for (var key in customFields) {
            fields.push({id: key, prefill: {"*": customFields[key]}});
        }
        zE('webWidget', 'updateSettings', {
            webWidget: {
                /*authenticate: {
                    jwtFn: function(callback) {
                        alert("BINGO");
                        callback("test");
                    }
                },*/
                contactForm: {
                    fields: fields
                }
            }
        });


        /*$.ajax({
            type: "POST",
            url: "https://viper.neodinamika.com/zendesk",
            data: "user_token=232"
        });*/
    }
};


zESettings = {
    webWidget: {
        authenticate: {
            jwtFn: function (callback) {
                alert("BBBB");
                callback("test");
            }
        },
    }
};


zE('webWidget', 'hide');
zE('webWidget:on', 'close', function () {
    zE('webWidget', 'hide');
});


