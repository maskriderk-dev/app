            let counter = 0;
            
            function toggle() { 
                                counter = counter+1;
                                let text = document.getElementById("one_input").value;
                                if (counter %2 == 1) { document.getElementById("one").innerHTML = text;  }
                                else { document.getElementById("one").innerHTML = "My App";  }
                                }
                                