function bodyLoad()
{
    let http = new XMLHttpRequest();
    http.open("GET","notices.json",true);
    http.send();

    http.onreadystatechange = function()
    {
        if(http.readyState === 3)
            document.querySelector("#status").textContent = `loading status`;
        if(http.readyState === 4)
        {               
            document.querySelector("#status").textContent = `Notices Loaded Successfully`;
            
            var notices = JSON.parse(http.responseText);
           
            document.querySelector("#heading-101").textContent = `${notices[0].title}`;
            document.querySelector("#category-101").textContent += `${notices[0].category}`;
            document.querySelector("#date-101").textContent += `${notices[0].date}`; 
        
            document.querySelector("#heading-102").textContent = `${notices[1].title}`;
            document.querySelector("#category-102").textContent += `${notices[1].category}`;
            document.querySelector("#date-102").textContent += `${notices[1].date}`; 
        
            document.querySelector("#heading-103").textContent = `${notices[2].title}`;
            document.querySelector("#category-103").textContent += `${notices[2].category}`;
            document.querySelector("#date-103").textContent += `${notices[2].date}`; 
        
        }            
            
    }
}

function noticeN101()
{
    let http = new XMLHttpRequest();
    http.open("GET","notices.json", true);
    http.send();
    http.onreadystatechange = function()
    {
        var notices = JSON.parse(http.responseText);
        if(http.readyState === 4)
        {
            document.querySelector("#noticeDetailsTitle").textContent = `${notices[0].title}`;
            document.querySelector("#noticeDetailsCategory").textContent = `${notices[0].category}`;
            document.querySelector("#noticeDetailsDate").textContent = `${notices[0].date}`; 
            document.querySelector("#status").textContent = `Notice Selected`; 
        }
    }
}

function noticeN102()
{
    let http = new XMLHttpRequest();
    http.open("GET","notices.json", true);
    http.send();
    http.onreadystatechange = function()
    {
        var notices = JSON.parse(http.responseText);
        if(http.readyState === 4)
        {
            document.querySelector("#noticeDetailsTitle").textContent = `${notices[1].title}`;
            document.querySelector("#noticeDetailsCategory").textContent = `${notices[1].category}`;
            document.querySelector("#noticeDetailsDate").textContent = `${notices[1].date}`; 
            document.querySelector("#status").textContent = `Notice Selected`; 

        }
    }
}

function noticeN103()
{
    let http = new XMLHttpRequest();
    http.open("GET","notices.json", true);
    http.send();
    http.onreadystatechange = function()
    {
        var notices = JSON.parse(http.responseText);
        if(http.readyState === 4)
        {
            document.querySelector("#noticeDetailsTitle").textContent = `${notices[2].title}`;
            document.querySelector("#noticeDetailsCategory").textContent = `${notices[2].category}`;
            document.querySelector("#noticeDetailsDate").textContent = `${notices[2].date}`; 
            document.querySelector("#status").textContent = `Notice Selected`; 
        }
    }
}

function loadFullNotice()
{
    let http = new XMLHttpRequest();
    http.open("GET", "notice.txt", true);
    http.send();

    http.onreadystatechange =  function()
    {
        if(http.readyState==4)
        {
            document.querySelector("#noticeContent").textContent = http.responseText; 
        }
    }
}