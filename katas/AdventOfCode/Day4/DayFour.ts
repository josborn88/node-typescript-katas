export function barcodeFixer(corruptedBarcodes :string, removeNewLines :boolean = false) :number {
    //so I think I'll start with an array on new line
    //that is then an aray for each barcode.

    if (removeNewLines) {
        corruptedBarcodes = corruptedBarcodes.replace(/\r?\n/g, '');
    }
    const barcodeArray = corruptedBarcodes.trim().split('\n');
    
    let stepsNeeded :number = 0;

    barcodeArray.forEach(barcode => {
        stepsNeeded += determineSteps(barcode);
    });

    return stepsNeeded;
}

function determineSteps(barcode :string) :number {
    const cleanBarcode :string = barcode.trim();

  for (let patternLen :number = 1; patternLen <= cleanBarcode.length; patternLen++) {
    let isValid :boolean = true;

    for (let slot = 0; slot < patternLen; slot++) {
      let expectedColor: string | null = null;

      for (let i = slot; i < cleanBarcode.length; i += patternLen) {
        const char = cleanBarcode[i];
        if (char === '?') continue;

        if (expectedColor === null) {
          expectedColor = char;
        } else if (char !== expectedColor) {
          isValid = false;
          break;
        }
      }

      if (!isValid) break;
    }

    if (isValid) return patternLen;
  }

  return cleanBarcode.length;
}