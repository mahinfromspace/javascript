import random


def make_ran_list(num, lower_bound, upper_bound):
    rng = random.Random()
    xs = list(range(lower_bound, upper_bound))
    rng.shuffle(xs)
    result = xs[:num]
    return result


print(make_ran_list(5, 1, 13))
