import numpy as np

import xgi
from xgi.utils.tensor import pairwise_incidence, ttsv1, ttsv2


def test_ttsv2_agrees_with_ttsv1():
    H = xgi.Hypergraph([[0, 1], [1, 2, 3]])
    node_dict = H.nodes.memberships()
    edge_dict = H.edges.members(dtype=dict)
    r = H.edges.size.max()
    x = np.array([0.1, 0.2, 0.3, 0.4])

    Y = ttsv2(pairwise_incidence(edge_dict, r), edge_dict, r, x, H.num_nodes)

    assert np.allclose(Y @ x, ttsv1(node_dict, edge_dict, r, x))
