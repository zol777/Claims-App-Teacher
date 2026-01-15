export default {
	Button2onClick () {
    if (!level_select.selectedOptionValue || level_select.selectedOptionValue.trim().length === 0) {
			showAlert("Level not yet selected","error");
      return;
		}

    if (!subject_select.selectedOptionValue || subject_select.selectedOptionValue.trim().length === 0) {
			showAlert("Subject not yet selected","error");
			return;
		}

    if (!group_select.selectedOptionValue || group_select.selectedOptionValue.trim().length === 0) {
			showAlert("Class / Group not yet selected","error");
      return;
		}

    if (!amount_input.text || amount_input.text.trim().length === 0 ) {
			showAlert("Amount (HKD) cannot be empty","error");
      return; 
		}

		if (!payee_input.text || payee_input.text.trim().length === 0) {
			showAlert("Payee cannot be empty","error");
      return;
		}

    var amount_to_claim = amount_input.value;
		
		if (amount_to_claim <= 0) {
			showAlert("Amount (HKD) must be bigger than 0","error");
      return;
		}
		
		if (amount_to_claim >= 1000000) {
			showAlert("Amount (HKD) must be smaller than 1,000,000","error");
      return;
		}
		
		find_proper_budget.run().then(
			() => {
				if (find_proper_budget.data === undefined || find_proper_budget.data[0] === undefined) {
					showAlert("Cannot find a proper budget for level:"+level_select.selectedOptionLabel+", subject:"+subject_select.selectedOptionLabel+"("+subject_select.selectedOptionValue+"), group:"+group_select.selectedOptionLabel,"error");
      	  return;
				}
				var remaining_claim = Number(find_proper_budget.data[0].remaining_claim);		

				if (amount_to_claim > remaining_claim) {
					showAlert("Remaining claims for level:"+level_select.selectedOptionLabel+", subject:"+subject_select.selectedOptionLabel+", group:"+group_select.selectedOptionLabel+" is "+remaining_claim+" which is not enough for amount("+amount_to_claim+") to be claimed. It may be required to reject some pending claims", "error");
      		return;
				}
		
    	add_new_claim.run().then(
				() => {
					resetWidget("level_select");
					resetWidget("subject_select");
					resetWidget("group_select");
					resetWidget("amount_input");
					resetWidget("payee_input");
					resetWidget("note_input");
					showAlert("Requested claim has been submitted to approal", "success"); 	
				});
    });

	}
}