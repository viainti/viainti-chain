import { blockchain, p2pAction } from '../../../service/context.js';

export default (req, res) => {
  const stats = blockchain.getExtendedStats();
  const connectedNodes = p2pAction.sockets.length;

  const lines = [
    '# HELP viaintiChain_block_height Current chain length',
    '# TYPE viaintiChain_block_height gauge',
    `viaintiChain_block_height ${stats.chainLength}`,
    '# HELP viaintiChain_total_transactions Total transactions on chain',
    '# TYPE viaintiChain_total_transactions counter',
    `viaintiChain_total_transactions ${stats.totalTransactions}`,
    '# HELP viaintiChain_total_stake Sum of validator stakes',
    '# TYPE viaintiChain_total_stake gauge',
    `viaintiChain_total_stake ${stats.totalStake}`,
    '# HELP viaintiChain_avg_block_time Average time between blocks',
    '# TYPE viaintiChain_avg_block_time gauge',
    `viaintiChain_avg_block_time ${stats.avgBlockTime}`,
    '# HELP viaintiChain_mempool_size Pending transactions in mempool',
    '# TYPE viaintiChain_mempool_size gauge',
    `viaintiChain_mempool_size ${stats.mempoolSize}`,
    '# HELP viaintiChain_connected_nodes Connected peers',
    '# TYPE viaintiChain_connected_nodes gauge',
    `viaintiChain_connected_nodes ${connectedNodes}`,
    '# HELP viaintiChain_unique_addresses Unique addresses that have transacted',
    '# TYPE viaintiChain_unique_addresses gauge',
    `viaintiChain_unique_addresses ${stats.uniqueAddresses}`
  ].join('\n');

  res.set('Content-Type', 'text/plain');
  res.send(lines + '\n');
};
