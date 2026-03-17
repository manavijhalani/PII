function toggle(){
            const selected = document.querySelector("input[name='filetype']:checked")
            if(selected.id=="text")
              {
                file.style.display="none"
                textbox.style.display="block"
                
              }
            else
              {
                textbox.style.display="none"
                file.style.display="block"
              }
        }