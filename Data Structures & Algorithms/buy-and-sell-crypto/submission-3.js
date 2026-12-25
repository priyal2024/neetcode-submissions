class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let min = prices[0];
        let max_profit = 0;
        for(let i=1; i<prices.length; i++){
            if(prices[i] < min){
                min = prices[i];
            }
            max_profit = Math.max(max_profit, prices[i] - min)
        }
        return max_profit;
    }
}
