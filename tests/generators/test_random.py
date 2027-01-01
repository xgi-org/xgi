import random

import numpy as np
import pytest
from scipy.special import comb

import xgi


def test_chung_lu_hypergraph():
    k1 = {1: 1, 2: 2, 3: 3, 4: 4}
    k2 = {1: 2, 2: 2, 3: 3, 4: 3}
    H = xgi.chung_lu_hypergraph(k1, k2)
    assert H.num_nodes == 4

    # seed
    H1 = xgi.chung_lu_hypergraph(k1, k2, seed=1)
    H2 = xgi.chung_lu_hypergraph(k1, k2, seed=2)
    H3 = xgi.chung_lu_hypergraph(k1, k2, seed=2)
    assert H1._edge != H2._edge
    assert H2._edge == H3._edge

    with pytest.warns(Warning):
        _ = xgi.chung_lu_hypergraph({1: 1, 2: 2}, {1: 2, 2: 2})


def test_chung_lu_hypergraph_edge_size_expectations():
    k1 = {i: 1 for i in range(16)}
    k2 = {0: 5, 1: 4, 2: 3, 3: 2, 4: 1, 5: 1}
    n_trials = 2000
    sums = {e: 0 for e in k2}
    for seed in range(n_trials):
        H = xgi.chung_lu_hypergraph(k1, k2, seed=seed)
        for e in k2:
            sums[e] += len(H._edge[e]) if e in H._edge else 0
    for e, target in k2.items():
        observed = sums[e] / n_trials
        assert abs(observed - target) < 0.25, f"edge {e}: {observed} vs {target}"


def test_dcsbm_hypergraph_edge_size_expectations():
    k1 = {i: 1 for i in range(6)}
    k2 = {0: 3, 1: 1, 2: 2, 3: 0}
    g1 = {0: 0, 1: 0, 2: 0, 3: 1, 4: 1, 5: 1}
    g2 = {0: 0, 1: 0, 2: 1, 3: 1}
    omega = np.array([[4, 0], [0, 2]])
    # Expected sizes: edge 0 gets 3 * 1 * 4 / (3 * 4) * 3 = 3.0; edge 2 gets 2 * 1 * 2 / (3 * 2) * 3 = 2.0
    n_trials = 1000
    sums = {0: 0, 1: 0, 2: 0}
    for seed in range(n_trials):
        H = xgi.degree_corrected_stochastic_block_model_hypergraph(
            k1, k2, g1, g2, omega, seed=seed
        )
        for e in sums:
            sums[e] += len(H._edge[e]) if e in H._edge else 0
    assert abs(sums[0] / n_trials - 3.0) < 0.1
    assert abs(sums[1] / n_trials - 1.0) < 0.1
    assert abs(sums[2] / n_trials - 2.0) < 0.1


def test_degree_corrected_stochastic_block_model_hypergraph():
    n = 50
    k1 = {i: random.randint(1, n) for i in range(n)}
    k2 = {i: sorted(k1.values())[i] for i in range(n)}
    g1 = {i: random.choice([0, 1]) for i in range(n)}
    g2 = {i: random.choice([0, 1]) for i in range(n)}
    omega = np.array([[n // 2, 10], [10, n // 2]])

    H = xgi.degree_corrected_stochastic_block_model_hypergraph(k1, k2, g1, g2, omega)

    assert H.num_nodes == 50

    # seed
    H1 = xgi.degree_corrected_stochastic_block_model_hypergraph(
        k1, k2, g1, g2, omega, seed=1
    )
    H2 = xgi.degree_corrected_stochastic_block_model_hypergraph(
        k1, k2, g1, g2, omega, seed=2
    )
    H3 = xgi.degree_corrected_stochastic_block_model_hypergraph(
        k1, k2, g1, g2, omega, seed=2
    )
    assert H1._edge != H2._edge
    assert H2._edge == H3._edge


def test_random_hypergraph():
    # seed
    H1 = xgi.random_hypergraph(10, [0.1, 0.01], seed=1)
    H2 = xgi.random_hypergraph(10, [0.1, 0.01], seed=2)
    H3 = xgi.random_hypergraph(10, [0.1, 0.01], seed=2)

    assert H1._edge != H2._edge
    assert H2._edge == H3._edge

    assert H1.num_nodes == 10
    assert xgi.unique_edge_sizes(H1) == [2, 3]

    # wrong inputs
    # p > 1
    with pytest.raises(ValueError):
        H1 = xgi.random_hypergraph(10, [1, 1.1])
    # p < 0
    with pytest.raises(ValueError):
        H1 = xgi.random_hypergraph(10, [1, -2])
    # p list and order number
    with pytest.raises(ValueError):
        H1 = xgi.random_hypergraph(10, [0.1, 0.1], order=3)
    # different lengths
    with pytest.raises(ValueError):
        H1 = xgi.random_hypergraph(10, [0.1, 0.1], order=[3])

    # uniform
    H4 = xgi.random_hypergraph(10, 0.1, order=2, seed=1)
    assert H4.num_nodes == 10
    assert xgi.unique_edge_sizes(H4) == [3]

    H5 = xgi.random_hypergraph(10, [0.1, 0.1], order=[1, 3], seed=1)
    assert H5.num_nodes == 10
    assert xgi.unique_edge_sizes(H5) == [2, 4]


def test_fast_random_hypergraph():
    # seed
    H1 = xgi.fast_random_hypergraph(10, [0.1, 0.01], seed=1)
    H2 = xgi.fast_random_hypergraph(10, [0.1, 0.01], seed=2)
    H3 = xgi.fast_random_hypergraph(10, [0.1, 0.01], seed=2)

    assert H1._edge != H2._edge
    assert H2._edge == H3._edge

    assert H1.num_nodes == 10
    assert xgi.unique_edge_sizes(H1) == [2, 3]

    # wrong inputs
    # p > 1
    with pytest.raises(ValueError):
        H1 = xgi.fast_random_hypergraph(10, [1, 1.1])
    # p < 0
    with pytest.raises(ValueError):
        H1 = xgi.fast_random_hypergraph(10, [1, -2])
    # p list and order number
    with pytest.raises(ValueError):
        H1 = xgi.fast_random_hypergraph(10, [0.1, 0.1], order=3)
    # different lengths
    with pytest.raises(ValueError):
        H1 = xgi.fast_random_hypergraph(10, [0.1, 0.1], order=[3])

    # uniform
    H4 = xgi.fast_random_hypergraph(10, 0.1, order=2, seed=1)
    assert H4.num_nodes == 10
    assert xgi.unique_edge_sizes(H4) == [3]

    H5 = xgi.fast_random_hypergraph(10, [0.1, 0.1], order=[1, 3], seed=1)
    assert H5.num_nodes == 10
    assert xgi.unique_edge_sizes(H5) == [2, 4]

    H5 = xgi.fast_random_hypergraph(10, [1, 1])
    assert H5.num_edges == comb(10, 2) + comb(10, 3)

    with pytest.raises(ValueError):
        xgi.fast_random_hypergraph(10, 0.1)

    with pytest.raises(ValueError):
        xgi.fast_random_hypergraph(10, 0.1, order=[1, 2])

    with pytest.raises(ValueError):
        xgi.fast_random_hypergraph(10, [1.1, 1])

    with pytest.raises(ValueError):
        xgi.fast_random_hypergraph(10, [-0.1, 1])


def test_simplicial_chung_lu_hypergraph():
    k1 = {i: random.randint(1, 10) for i in range(20)}
    k2 = {i: sorted(k1.values())[i] for i in range(20)}

    H = xgi.simplicial_chung_lu_hypergraph(k1, k2, p=0.5)
    assert H.num_nodes == 20

    # seed reproducibility
    H1 = xgi.simplicial_chung_lu_hypergraph(
        k1, k2, p=0.5, seed=np.random.default_rng(2)
    )
    H2 = xgi.simplicial_chung_lu_hypergraph(
        k1, k2, p=0.5, seed=np.random.default_rng(2)
    )
    assert H1._edge == H2._edge

    # warning on mismatched degree/size sums
    with pytest.warns(Warning):
        _ = xgi.simplicial_chung_lu_hypergraph({0: 1, 1: 2}, {0: 2, 1: 2}, p=0.5)

    # invalid p
    with pytest.raises(ValueError):
        xgi.simplicial_chung_lu_hypergraph(k1, k2, p=-0.1)
    with pytest.raises(ValueError):
        xgi.simplicial_chung_lu_hypergraph(k1, k2, p=1.5)


def test_random_nested_hypergraph():
    H = xgi.random_nested_hypergraph(20, 5, 4, [0.8, 0.5])
    assert H.num_nodes == 20

    # edge sizes should be between 2 and d
    for edge in H.edges.members(dtype=list):
        assert 2 <= len(edge) <= 4

    # scalar epsilon
    H = xgi.random_nested_hypergraph(20, 5, 4, 0.8)
    assert H.num_nodes == 20

    # seed reproducibility
    H1 = xgi.random_nested_hypergraph(
        20, 5, 4, [0.8, 0.5], seed=np.random.default_rng(2)
    )
    H2 = xgi.random_nested_hypergraph(
        20, 5, 4, [0.8, 0.5], seed=np.random.default_rng(2)
    )
    assert H1._edge == H2._edge

    # too many facets
    with pytest.raises(ValueError):
        xgi.random_nested_hypergraph(4, 5, 3, 0.8)

    # force dense facet sampling
    H = xgi.random_nested_hypergraph(5, 9, 3, 1, seed=np.random.default_rng(1))
    assert sum(1 for edge in H.edges.members(dtype=list) if len(edge) == 3) == 9


def test_pr_655():
    import warnings

    with warnings.catch_warnings():
        warnings.simplefilter("error")
        # if this throws an error, then PR 655 doesn't fix the issue
        xgi.fast_random_hypergraph(100, [0.1, 0.001], seed=2)


def test_watts_strogatz_hypergraph():
    n, d, k, l = 20, 3, 4, 2
    lattice = xgi.ring_lattice(n, d, k, l)

    # p=0 leaves the ring lattice untouched
    H = xgi.watts_strogatz_hypergraph(n, d, k, l, 0, seed=0)
    assert H.edges.members() == lattice.edges.members()

    for p in [0.2, 0.5, 1]:
        for seed in range(20):
            H = xgi.watts_strogatz_hypergraph(n, d, k, l, p, seed=seed)
            assert H.num_nodes == n
            assert H.num_edges == lattice.num_edges
            # rewiring preserves edge size (issue #782)
            assert xgi.unique_edge_sizes(H) == [d]
            # node IDs stay plain ints (issue #782)
            assert all(type(v) is int for e in H.edges.members().values() for v in e)

    # seeding is reproducible
    H1 = xgi.watts_strogatz_hypergraph(n, d, k, l, 0.5, seed=1)
    H2 = xgi.watts_strogatz_hypergraph(n, d, k, l, 0.5, seed=1)
    assert H1.edges.members() == H2.edges.members()

    # each rewired edge keeps its originating node, including edges that wrap
    # around the ring (e.g. [18, 1, 2] for n=20, l=2, where min() would be 1).
    # With p=1, every node is then still in the k//2 edges it originated.
    for seed in range(20):
        H = xgi.watts_strogatz_hypergraph(n, d, k, l, 1, seed=seed)
        assert min(H.nodes.degree.asdict().values()) >= k // 2

    # only the farthest node of each edge is rewired, and never to a node
    # already in the edge
    lattice_edges = xgi.generators.lattice._ring_lattice_edges(n, d, k, l)
    for seed in range(20):
        H = xgi.watts_strogatz_hypergraph(n, d, k, l, 1, seed=seed)
        for e, members in enumerate(lattice_edges):
            new = H.edges.members(e)
            assert set(members[:-1]) <= new
            assert len(new) == d
