// Task 9: Reverse String WITHOUT reverse()

{
  let str = "hello";

  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }

  console.log(reversed);
}

// Output :
// "olleh"