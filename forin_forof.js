// // // // // // const objeto = {a:1, b:2, c:3}
// // // // // // for (const item in objeto){
// // // // // //     console.log(objeto[item])
// // // // // // }
// // // // // // const lista = [4,5,6]
// // // // // // for (const itens of lista){
// // // // // //     console.log(itens)
// // // // // // }

// // // // // // const frase ="The quick brown fox jumps over the lazy dog"

// // // // // // console.log(frase.includes("fox"))
// // // // // // const a = 5 * "2"
// // // // // // console.log(Number.isNaN(a))

// // // // // // const b = []
// // // // // // const c = {}
// // // // // // console.log(Array.isArray(b), Array.isArray(c));
// // // // // // const array1 = ["a","B","2"]
// // // // // // array1.forEach(element => { console.log(element)

// // // // // // });

// // // // // // const result = Object.assign(alpha,beta)
// // // // // // console.log(result)
// // // // // const a = {a: 2, b: 3}
// // // // // const b = {b:4, c:5}

// // // // // function teste(target, source){
// // // // //     if (Array.isArray(target) || Array.isArray(source)){
// // // // //         return "Função aceita apenas arrays"
// // // // //     }
// // // // //     if(typeof target === 'string' || typeof source === 'string' ){
// // // // //         return "VAI SE FUDER"
// // // // //     }
// // // // //     const resultado = {...target}
// // // // //     for(const item in source){
// // // // //         resultado[item] = source[item]
// // // // //     }
// // // // //     return console.log(resultado);

// // // // // }
// // // // // console.log(teste(a,b))
// // // // const a = [1,6,12]
// // // // // a.map((element,index, array)=> console.log(element))
// // // // function teste(lista, cb){
// // // //     if(!Array.isArray(lista)){
// // // //         return "Função não é array"
// // // //     }
// // // //     const resultado = []
// // // //     for(let i = 0; i < lista.length; i++){
// // // //         const cbRe = cb(lista[i], i, lista);
// // // //       resultado.push(cbRe)
// // // //     }
// // // //     return resultado
// // // // }const resultado2 = teste(a, (element,index, array)=>(element))
// // // // console.log(resultado2)
// // // const palavras = ["spray", "elite", "exuberant", "destruction", "present"];
// // // function teste(lista, cb) {
// // //   const resultado = [];
// // //   for (let i = 0; i < lista.length; i++) {
// // //     if(cb(lista[i])){ 
// // //         resultado.push(lista[i]);
// // //     }
// // //   }
// // //   return resultado;
// // // }
// // // const r2 = teste(palavras, (element) => element.length > 6)
// // // console.log(r2);
// const object = {
//     a: "string",
//     b: 42,
//     c: false
// }
// console.log(Object.keys(object))
// function teste(objeto){
//     const resultado = []
//     for(const key in objeto){
//         resultado.push(key)
//     }return resultado
// }
// const resultado =teste(object)
// console.log(resultado)

const inventory = [
    { name: "asparagus", type: "vegetables", quantity: 9 },
    { name: "bananas", type: "fruit", quantity: 5 },
    { name: "goat", type: "meat", quantity: 23 },
    { name: "cherries", type: "fruit", quantity: 12 },
    { name: "fish", type: "meat", quantity: 22 },
  ];
  
  const result = Object.groupBy(inventory, ({ quantity }) =>
    quantity < 6 ? "restock" : "sufficient",
  );
  console.log(result.restock);
  // [{ name: "bananas", type: "fruit", quantity: 5 }]
  function grupos(lista,cb){
    const result = {}
    for(let i = 0; i <lista.length; i++){
        const chaves = cb(lista[i]);
        if(!result[chaves]) result[chaves] = []
        result[chaves].push(lista[i])
    }
        return result
        
        
    }const resultado = grupos(inventory, ({quantity}) => quantity < 6 ? "restock" : "sufficient") 
    console.log(resultado)
  